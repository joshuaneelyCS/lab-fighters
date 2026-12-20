import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            Stage { CapacitorView().ignoresSafeArea() }
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
                .defersSystemGestures(on: .all)
                .onOpenURL { url in
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}

/// The game is upright, so it gets an upright screen whatever shape the window is. An iPhone, and an iPad held upright, are
/// filled from edge to edge. In a window wider than an iPad's screen is (an iPad held sideways, or a window pulled wide: from
/// iPadOS 27 on an app can't refuse either), it stands in the middle at full height, with black beside it.
struct Stage<Content: View>: View {
    @ViewBuilder var content: Content
    private let widest: CGFloat = 0.78   // width over height: the squarest iPad held upright is 0.75

    var body: some View {
        GeometryReader { g in
            content
                .frame(width: min(g.size.width, g.size.height * widest), height: g.size.height)
                .frame(width: g.size.width, height: g.size.height)
        }
        .ignoresSafeArea()
        .background(Color.black.ignoresSafeArea())
    }
}
