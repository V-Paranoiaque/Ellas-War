import QtQuick 2.0
import Sailfish.Silica 1.0
import Sailfish.WebView 1.0

ApplicationWindow {
    initialPage: Component {
        WebViewPage {
            allowedOrientations: Orientation.All

            WebView {
                anchors.fill: parent
                visible: serverReady
                // Served by src/localserver.cpp (Angular build in www/)
                url: serverReady ? appUrl : "about:blank"
            }

            // ViewPlaceholder needs a SilicaFlickable parent
            SilicaFlickable {
                anchors.fill: parent
                visible: !serverReady

                ViewPlaceholder {
                    enabled: !serverReady
                    text: qsTr("Ellas War cannot start")
                    hintText: qsTr("The local port is in use. Close Ellas War and open it again.")
                }
            }
        }
    }
    cover: Qt.resolvedUrl("cover/CoverPage.qml")
    allowedOrientations: defaultAllowedOrientations
}
