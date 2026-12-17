import Foundation
import Capacitor
import AuthenticationServices
import Security

/// The player's account, the part only the app can do; the game's side is js/net/account.js.
/// - The account's key is kept in the Keychain, which outlives the app: deleted and installed again, the game finds its
///   account, and with it the player's progress, by itself.
/// - Sign in with Apple, to bring the same account to another phone. Only Apple's signed token goes to the game, and from
///   there to the server, which checks it; neither the player's name nor their e-mail address is asked for.
/// Registered by GameViewController.capacitorDidLoad() (CapacitorView.swift); JavaScript calls it as "Account".
@objc(AccountPlugin)
public class AccountPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AccountPlugin"
    public let jsName = "Account"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "key", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "keep", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "forget", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "apple", returnType: CAPPluginReturnPromise)
    ]

    // ---------- the key, in the Keychain ----------
    private let item: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrService as String: "com.joshuaneely.labfighters.account",
        kSecAttrAccount as String: "key"
    ]

    /// key() -> {key?}: the account's key, if this phone has one
    @objc func key(_ call: CAPPluginCall) {
        var q = item, out: CFTypeRef?
        q[kSecReturnData as String] = true
        q[kSecMatchLimit as String] = kSecMatchLimitOne
        let status = SecItemCopyMatching(q as CFDictionary, &out)
        if status == errSecSuccess, let d = out as? Data, let s = String(data: d, encoding: .utf8) { return call.resolve(["key": s]) }
        if status == errSecItemNotFound { return call.resolve([:]) }
        call.reject("Keychain: \(status)")
    }

    /// keep({key}): the account this phone is in from now on
    @objc func keep(_ call: CAPPluginCall) {
        guard let s = call.getString("key"), let d = s.data(using: .utf8) else { return call.reject("No key") }
        let data: [String: Any] = [kSecValueData as String: d, kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlock]
        var status = SecItemUpdate(item as CFDictionary, data as CFDictionary)
        if status == errSecItemNotFound { status = SecItemAdd(item.merging(data) { $1 } as CFDictionary, nil) }
        if status == errSecSuccess { call.resolve() } else { call.reject("Keychain: \(status)") }
    }

    /// forget(): signed out, or the account was deleted
    @objc func forget(_ call: CAPPluginCall) {
        SecItemDelete(item as CFDictionary)
        call.resolve()
    }

    // ---------- Sign in with Apple ----------
    private var signIn: AppleSignIn?

    /// apple({nonce}) -> {status: "ok", jwt} | {status: "cancelled" | "busy" | "failed", message?}. nonce: goes into Apple's token as it is
    @objc func apple(_ call: CAPPluginCall) {
        guard let nonce = call.getString("nonce") else { return call.reject("No nonce") }
        DispatchQueue.main.async {
            guard self.signIn == nil else { return call.resolve(["status": "busy"]) }
            let s = AppleSignIn(window: self.bridge?.viewController?.view.window) { [weak self] r in
                self?.signIn = nil
                call.resolve(r)
            }
            self.signIn = s
            s.start(nonce)
        }
    }
}

/// One go at Sign in with Apple: Apple's own sheet, and what came of it.
private final class AppleSignIn: NSObject, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    private let window: UIWindow?
    private let done: ([String: Any]) -> Void

    init(window: UIWindow?, done: @escaping ([String: Any]) -> Void) {
        self.window = window
        self.done = done
    }

    func start(_ nonce: String) {
        let r = ASAuthorizationAppleIDProvider().createRequest()
        r.requestedScopes = []
        r.nonce = nonce
        let c = ASAuthorizationController(authorizationRequests: [r])
        c.delegate = self
        c.presentationContextProvider = self
        c.performRequests()
    }

    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor { window ?? ASPresentationAnchor() }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        guard let c = authorization.credential as? ASAuthorizationAppleIDCredential, let d = c.identityToken, let jwt = String(data: d, encoding: .utf8) else {
            return done(["status": "failed"])
        }
        done(["status": "ok", "jwt": jwt])
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        if (error as? ASAuthorizationError)?.code == .canceled { return done(["status": "cancelled"]) }
        done(["status": "failed", "message": error.localizedDescription])
    }
}
