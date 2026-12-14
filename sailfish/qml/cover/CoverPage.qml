import QtQuick 2.0
import Sailfish.Silica 1.0

CoverBackground {
    Column {
        anchors.centerIn: parent
        width: parent.width - 2 * Theme.paddingLarge
        spacing: Theme.paddingMedium

        Image {
            anchors.horizontalCenter: parent.horizontalCenter
            source: "/usr/share/icons/hicolor/128x128/apps/harbour-ellaswar.png"
            sourceSize.width: Theme.iconSizeLauncher
            sourceSize.height: Theme.iconSizeLauncher
        }

        Label {
            width: parent.width
            horizontalAlignment: Text.AlignHCenter
            text: "Ellas War"
            color: Theme.highlightColor
            font.pixelSize: Theme.fontSizeLarge
            wrapMode: Text.Wrap
        }
    }
}
