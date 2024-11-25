#include <iostream>
#include "ServerRequestManager.h"
#include "ServerSettings.h"
int main() {
    const auto resource_manager = make_shared<ServerResourceManager>();
    const auto server_settings = make_shared<ServerSettings>();
    ServerService server_service{resource_manager, server_settings};
    cout << "Running on http://" << server_settings->get_settings()->get_bind_address() << ":" << server_settings->get_settings()->get_port() <<  endl;
    server_service.start();
    return 0;
}