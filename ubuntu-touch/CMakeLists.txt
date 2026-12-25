# Ubuntu Touch app: QtWebEngine (Morph.Web) shell around the Angular build.
# Built by clickable (see clickable.yaml), which mounts the repository root.
cmake_minimum_required(VERSION 3.16)
project(ellaswar CXX)

set(CMAKE_AUTOMOC ON)
set(CMAKE_AUTORCC ON)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

find_package(Qt5 REQUIRED COMPONENTS Core Gui Network Qml Quick WebEngine)

set(WWW_DIR ${CMAKE_SOURCE_DIR}/www)
if(NOT EXISTS ${WWW_DIR}/index.html)
    message(FATAL_ERROR "www/ is missing: run 'npm run ubuntutouch:build' in the repository root first")
endif()

# Same local server as the Sailfish OS app
set(SAILFISH_SRC ${CMAKE_SOURCE_DIR}/../sailfish/src)

add_executable(ellaswar
    src/main.cpp
    ${SAILFISH_SRC}/localserver.cpp
    ${SAILFISH_SRC}/localserver.h
    ellaswar.qrc
)
target_include_directories(ellaswar PRIVATE ${SAILFISH_SRC})
target_link_libraries(ellaswar PRIVATE
    Qt5::Core Qt5::Gui Qt5::Network Qt5::Qml Qt5::Quick Qt5::WebEngine)

# Click package layout: everything at the root of the package
install(TARGETS ellaswar RUNTIME DESTINATION ${CMAKE_INSTALL_PREFIX})
install(FILES manifest.json ellaswar.apparmor ellaswar.desktop
    DESTINATION ${CMAKE_INSTALL_PREFIX})
install(FILES ${CMAKE_SOURCE_DIR}/../res/electron/icon@2x.png
    DESTINATION ${CMAKE_INSTALL_PREFIX} RENAME ellaswar.png)
install(DIRECTORY ${WWW_DIR} DESTINATION ${CMAKE_INSTALL_PREFIX})
