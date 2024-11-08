#include "ServerRequestManager.h"
#include <iostream>
#include "ServerFunctions.h"
#include "json.hpp"
using namespace nlohmann;
ServerResourceManager::ServerResourceManager() {
    _resource = make_shared<Resource>();
    _resource->set_path(
        "/{operation: login|signin}"
                "/{value: .*}");
    _resource->set_method_handler("GET", [&](const auto session) {get_handler(session);});
}
shared_ptr<Resource> ServerResourceManager::get_resource() const {
        return _resource;
}
vector<string> value_parser(const string &operation, const string &value) {
    vector<string> result;
    result.push_back(operation);
    string temp = "";
    for (const char c : value) {
        if (c == '$') {
            if (temp.length() != 0) {
                result.push_back(temp);
            }
            temp = "";
        } else {
            temp.push_back(c);
        }
    }
    if (temp.length() != 0) {
        result.push_back(temp);
    }
    return result;
}
vector<string> ServerResourceManager::get_path_parameters(const shared_ptr<Session> session) {
    const auto &request = session->get_request();
    const auto operation = request->get_path_parameter("operation");
    const auto value = request->get_path_parameter("value");
    return value_parser(operation, value);
}
void ServerResourceManager::get_handler(const shared_ptr<Session> session) {
    vector<string> v = get_path_parameters(session);
    for (const auto &item : v) {
        cout << item << " ";
    }
    cout << endl;
    json result = {};
    if (v[0] == "login" && v.size() == 2) {
        result["result"] = login(v[1]);
    } else if (v[0] == "signin" && v.size() == 3) {
        result["result1"] = "negative";
        result["result2"] = "negative aswell";
    } else {
        result["result"] = "error";
    }
    const auto content = result.dump();
    session->close(OK, content,{{"Content-Length", to_string(content.size())}});
}