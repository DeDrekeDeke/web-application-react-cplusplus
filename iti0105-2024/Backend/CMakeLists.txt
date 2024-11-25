cmake_minimum_required(VERSION 3.29)
project(Backend)
set(CMAKE_CXX_STANDARD 20)

add_executable(Backend
        main.cpp
        ServerRequestManager.cpp
        ServerSettings.cpp
        ServerRequestFunctions.cpp
        Database.cpp
        src/bcrypt.cpp
        src/blowfish.cpp
        TokenManager.cpp
        CardManager.cpp)
target_link_libraries(Backend restbed)
target_include_directories(Backend PUBLIC ${CMAKE_SOURCE_DIR}/include)
target_include_directories(Backend PRIVATE ${CMAKE_SOURCE_DIR}/src)
set(GCC_COVERAGE_COMPILE_FLAGS "-O2")
set(CMAKE_CXX_FLAGS "${CMAKE_CXX_FLAGS} ${GCC_COVERAGE_COMPILE_FLAGS}" )