Name:       harbour-ellaswar
Summary:    Ellas War, online strategy game in Ancient Greece
# Set from package.json by scripts/sailfish-sync-version.mjs
Version:    2.2.2
Release:    1
License:    AGPLv3+
URL:        https://ellaswar.eu
Source0:    %{name}-%{version}.tar.bz2

# Harbour FAQ 2.16: Requires must not be versioned
Requires:   sailfishsilica-qt5
Requires:   sailfish-components-webview-qt5
# Imported by Sailfish.WebView's WebView.qml: without them "WebView unavailable"
Requires:   sailfish-components-webview-qt5-popups
Requires:   sailfish-components-webview-qt5-pickers

BuildRequires:  pkgconfig(sailfishapp) >= 1.0.2
BuildRequires:  pkgconfig(Qt5Core)
BuildRequires:  pkgconfig(Qt5Gui)
BuildRequires:  pkgconfig(Qt5Network)
BuildRequires:  pkgconfig(Qt5Qml)
BuildRequires:  pkgconfig(Qt5Quick)
BuildRequires:  desktop-file-utils

# Harbour: the app must not provide anything to the system
%define __provides_exclude_from ^%{_datadir}/.*$

%description
Build your city in Ancient Greece, raise an army, pray to the gods and
fight other players in this free online strategy game.

%prep
%setup -q -n %{name}-%{version}

%build
%qmake5
%make_build

%install
%qmake5_install

desktop-file-install --delete-original \
  --dir %{buildroot}%{_datadir}/applications \
   %{buildroot}%{_datadir}/applications/*.desktop

%files
# Harbour refuses executable data files: do not keep the source modes
# (some files of src/assets are executable in git)
%defattr(644,root,root,755)
%attr(755,root,root) %{_bindir}/%{name}
%{_datadir}/%{name}
%{_datadir}/applications/%{name}.desktop
%{_datadir}/icons/hicolor/*/apps/%{name}.png
