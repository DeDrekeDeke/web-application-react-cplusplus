#pragma once
#include <string>
#include <tuple>
#include "Interface.h"
#include "json.hpp"
using namespace nlohmann;
class ServerResourceManager : public Interface::ResourceManager {
    public:
        ServerResourceManager();
        shared_ptr<Resource> get_resource() const final;
    private:
        static vector<string> GET_path_parameters(const shared_ptr<Session> &session);
        static void GET_handler(const shared_ptr<Session> &session);
        static void POST_handler(const shared_ptr<Session>& session);
        static void OPTIONS_handler(const shared_ptr<Session>& session);
        static string to_json(const string& result);
        shared_ptr<Resource> _resource;
};