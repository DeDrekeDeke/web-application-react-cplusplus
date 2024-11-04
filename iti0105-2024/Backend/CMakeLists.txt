cmake_minimum_required(VERSION 3.29)
project(Backend)
set(CMAKE_CXX_STANDARD 20)

add_executable(Backend
        server.cpp
        ServerResourceFactory.cpp
        ServerService.cpp
        ServerSettingsFactory.cpp
        ServerService.cpp)
target_link_libraries(Backend restbed)
target_include_directories(Backend PUBLIC ${CMAKE_SOURCE_DIR}/include)


