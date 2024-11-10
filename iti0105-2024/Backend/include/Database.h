#pragma once
#include <string>
#include "json.hpp"
using namespace std;
using namespace nlohmann;
bool does_account_exist(const string& uniid);
json read_from_credentials(const string& uniid);
void write_to_credentials(const string& uniid, const string& password, const string& nickname);
