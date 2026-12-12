import Foundation
import Capacitor
import StoreKit

/// In-app purchases for the game's bundles (consumables), with StoreKit 2. The game's side is js/core/store.js:
/// it asks for prices, starts a purchase, hands out what was bought and saves it, and only then calls finish().
/// A purchase that isn't finished yet (the app closed in between, or a parent approved an Ask to Buy later) comes back
/// from pending() on the next launch, or as a "purchase" event, so nothing bought is ever lost.
/// StoreKit checks each transaction's signature on the phone; only verified ones are handed to the game.
/// Registered by GameViewController.capacitorDidLoad() (CapacitorView.swift); JavaScript calls it as "Store".
@objc(StorePlugin)
public class StorePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StorePlugin"
    public let jsName = "Store"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "products", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "buy", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "finish", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pending", returnType: CAPPluginReturnPromise)
    ]

    @MainActor private var cache: [String: Product] = [:]
    private var updates: Task<Void, Never>?

    override public func load() {
        // purchases that complete outside a buy() call: Ask to Buy approvals, and ones made on another device
        updates = Task.detached { [weak self] in
            for await result in Transaction.updates {
                guard case .verified(let t) = result else { continue }
                if t.revocationDate != nil { await t.finish(); continue }   // refunded: nothing to hand out
                self?.notifyListeners("purchase", data: StorePlugin.info(t), retainUntilConsumed: true)
            }
        }
    }

    deinit { updates?.cancel() }

    static func info(_ t: Transaction) -> [String: Any] {
        ["tx": String(t.id), "product": t.productID]
    }

    /// products({ids}) -> {products: [{id, price, title, description}]}: the price already formatted in the player's currency
    @objc func products(_ call: CAPPluginCall) {
        let ids = call.getArray("ids", String.self) ?? []
        Task { @MainActor in
            do {
                let list = try await Product.products(for: ids)
                for p in list { self.cache[p.id] = p }
                call.resolve(["products": list.map { ["id": $0.id, "price": $0.displayPrice, "title": $0.displayName, "description": $0.description] }])
            } catch {
                call.reject("The App Store couldn't be reached: \(error.localizedDescription)")
            }
        }
    }

    /// buy({id}) -> {status: "ok", tx, product} | {status: "cancelled" | "pending" | "unavailable" | "failed", message?}
    /// An "ok" purchase is NOT finished here: the game finishes it once it has handed it out and saved.
    @objc func buy(_ call: CAPPluginCall) {
        guard let id = call.getString("id") else { return call.reject("No product id") }
        Task { @MainActor in
            do {
                var product = self.cache[id]
                if product == nil {
                    product = try await Product.products(for: [id]).first
                    if let p = product { self.cache[id] = p }
                }
                guard let product else { return call.resolve(["status": "unavailable"]) }
                let result: Product.PurchaseResult
                if #available(iOS 17.0, *), let scene = self.bridge?.viewController?.view.window?.windowScene {
                    result = try await product.purchase(confirmIn: scene)
                } else {
                    result = try await product.purchase()
                }
                switch result {
                case .success(.verified(let t)):
                    call.resolve(["status": "ok", "tx": String(t.id), "product": t.productID])
                case .success(.unverified(let t, _)):
                    await t.finish()
                    call.resolve(["status": "failed", "message": "The App Store couldn't confirm this purchase."])
                case .userCancelled:
                    call.resolve(["status": "cancelled"])
                case .pending:
                    call.resolve(["status": "pending"])
                @unknown default:
                    call.resolve(["status": "failed"])
                }
            } catch {
                call.resolve(["status": "failed", "message": error.localizedDescription])
            }
        }
    }

    /// finish({tx}): the game has handed this purchase out and saved it
    @objc func finish(_ call: CAPPluginCall) {
        guard let tx = call.getString("tx"), let id = UInt64(tx) else { return call.reject("No transaction id") }
        Task {
            for await result in Transaction.unfinished {
                let t = result.unsafePayloadValue
                if t.id == id { await t.finish(); break }
            }
            call.resolve()
        }
    }

    /// pending() -> {list: [{tx, product}]}: verified purchases not handed out yet (refunded and unverified ones are cleared)
    @objc func pending(_ call: CAPPluginCall) {
        Task {
            var list: [[String: Any]] = []
            for await result in Transaction.unfinished {
                switch result {
                case .verified(let t):
                    if t.revocationDate != nil { await t.finish() } else { list.append(StorePlugin.info(t)) }
                case .unverified(let t, _):
                    await t.finish()
                }
            }
            call.resolve(["list": list])
        }
    }
}
