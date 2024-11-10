#pragma once
#include <string>
#include <tuple>
#include "Interface.h"
class ServerResourceManager : public Interface::ResourceManager {
    public:
        ServerResourceManager();
        shared_ptr<Resource> get_resource() const final;
    private:
        static vector<string> get_path_parameters(const shared_ptr<Session> &session);
        static string to_json(const string& result);
        static void get_handler(const shared_ptr<Session> &session);
        shared_ptr<Resource> _resource;
};