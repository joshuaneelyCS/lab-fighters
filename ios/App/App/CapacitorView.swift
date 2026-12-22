import SwiftUI
import Capacitor

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        GameViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

/// The game fills the whole screen: no status bar, the home indicator fades away while you play (Info.plist,
/// App.swift and the SystemBars setting in capacitor.config.json), and a stroke that starts at an edge draws instead
/// of leaving the app (a second swipe still goes home).
class GameViewController: CAPBridgeViewController {
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .portrait }

    /// the app's own plugins (not from npm): in-app purchases (StorePlugin.swift), the player's account (AccountPlugin.swift:
    /// its key in the Keychain, Sign in with Apple), the menu music (MusicPlugin.swift) and the game's signed updates
    /// (WebUpdatePlugin.swift, which has to load before Capacitor picks which copy of the game to start)
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(StorePlugin())
        bridge?.registerPluginInstance(AccountPlugin())
        bridge?.registerPluginInstance(MusicPlugin())
        bridge?.registerPluginInstance(WebUpdatePlugin())
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        let dark = UIColor.black   // as the launch screen, and the intro the game opens with (index.html, #intro): one black into the next
        view.backgroundColor = dark
        webView?.isOpaque = false
        webView?.backgroundColor = dark
        webView?.scrollView.backgroundColor = dark
        webView?.scrollView.bounces = false
        webView?.scrollView.contentInsetAdjustmentBehavior = .never
    }
}
