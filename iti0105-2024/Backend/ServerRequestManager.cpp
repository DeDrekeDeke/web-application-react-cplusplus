#include "ServerRequestManager.h"
#include <iostream>
#include <memory>
#include <restbed>
#include "ServerRequestFunctions.h"
#include "json.hpp"
using namespace nlohmann;
ServerResourceManager::ServerResourceManager() {
    _resource = make_shared<Resource>();
    _resource->set_path(
        "/{operation: nexus|login|signup}"
                "/{value: .*}");
    _resource->set_method_handler("GET", GET_handler);
    _resource->set_method_handler("POST", POST_handler);
    _resource->set_method_handler("OPTIONS", OPTIONS_handler);
}
shared_ptr<Resource> ServerResourceManager::get_resource() const {
        return _resource;
}
vector<string> GET_value_parser(const string &operation, const string &value) {
    vector<string> result;
    result.push_back(operation);
    string temp;
    for (const char c : value) {
        if (c == '$') {
            if (!temp.empty()) {
                result.push_back(temp);
            }
            temp = "";
        } else {
            temp.push_back(c);
        }
    }
    if (!temp.empty()) {
        result.push_back(temp);
    }
    return result;
}
vector<string> ServerResourceManager::GET_path_parameters(const shared_ptr<Session> &session) {
    const auto &request = session->get_request();
    const auto operation = request->get_path_parameter("operation");
    const auto value = request->get_path_parameter("value");
    return GET_value_parser(operation, value);
}
void ServerResourceManager::GET_handler(const shared_ptr<Session> &session) {
    const vector<string> v = GET_path_parameters(session);
    json result = {};
    result["result"] = "error";
    const auto content = result.dump();
    session->close(OK, content,{{"Content-Length", to_string(content.size())}});
}
json POST_processor(const Bytes &body) {
    json v = json::parse(body.data(), body.data() + body.size()), result = {};
    cout << v << endl;
    if (v["operation"] == "login" && v.size() == 3) {
        result["result"] = login(v["email"], v["password"]);
    } else if (v["operation"] == "signup" && v.size() == 4) {
        result["result"] = sign_up(v["email"], v["password"], v["nickname"]);
    } else if (v["operation"] == "token_auth" && v.size() == 2) {
        result["result"] = token_authentication(v["token"]);
    } else if (v["operation"] == "logoff" && v.size() == 2) {
        logoff(v["token"]);
        result["result"] = "approved";
    } else if (v["operation"] == "get_inventory" && v.size() == 3) {
        result = fetch_from_inventory(v["token"], v["collection"]);
    } else if (v["operation"] == "open_card" && v.size() == 3) {
        result = open_card(v["token"], v["redeem_code"]);
    } else if (v["operation"] == "get_account_info" && v.size() == 2) {
        result = get_account_info(v["token"]);
    } else if (v["operation"] == "buy_card_pack" && v.size() == 4) {
        result = buy_card_pack(v["token"], v["collection"], v["karbux"]);
    } else if (v["operation"] == "sell_card" && v.size() == 4) {
        result["result"] = sell_card(v["token"], v["card"], v["quantity"]);
    } else if (v["operation"] == "get_karbux" && v.size() == 2) {
        result["result"] = get_karbux(v["token"]);
    } else if (v["operation"] == "generate_redeem_code" && v.size() == 4) {
        result["result"] = generate_redeem_code(v["token"], v["hour"], v["minute"]);
    } else if (v["operation"] == "check_redeem_code" && v.size() == 3) {
        result["result"] = check_redeem_code(v["token"], v["redeem_code"]);
    } else if (v["operation"] == "admin_token_auth" && v.size() == 2) {
        result["result"] = admin_token_authentication(v["token"]);
    } else {
        result["result"] = "error";
    }
    return result;
}
void ServerResourceManager::POST_handler(const shared_ptr<Session>& session) {
    const auto &request = session->get_request();
    const int content_length = request->get_header( "Content-Length", 0);
    session->fetch(content_length, [](const shared_ptr<Session> &session, const Bytes &body){
        const json result = POST_processor(body);
        const auto content = result.dump();
        session->close(OK, content,{{"Content-Length", to_string(content.size())}});
    });
}
void ServerResourceManager::OPTIONS_handler(const shared_ptr<Session> &session) {
    session->close(OK);
}