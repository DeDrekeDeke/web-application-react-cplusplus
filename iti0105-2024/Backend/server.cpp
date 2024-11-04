#include<iostream>
#include "ServerResourceFactory.h"
#include "ServerServiceSettingsFactory.h"
#include "ServerService.h"
int main() {
    auto calc_resource_factory = make_shared<ServerResourceFactory>();
    auto calc_service_settings_factory = make_shared<SettingsFactory>();
    ServerService calc_service {calc_resource_factory, calc_service_settings_factory};
    std::cout << "Running on http://127.0.0.1:8080" << endl;
    calc_service.start();
    return 0;
}