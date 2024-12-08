#pragma once
#include <string>
#include "json.hpp"
using namespace std;
using namespace nlohmann;
bool does_account_exist(const string& email);
json read_from_credentials(const string& email);
void write_to_credentials(const string& email, const string& password, const string& nickname);
json get_inventory(const string &email, const string &collection);
void add_to_inventory(const string &email, const string &collection, const vector<string> &cards);
void write_to_info(const string &email, const string &nickname, const string &karbux);
json read_from_info(const string &email);
int read_from_bank(const string &email);
void write_to_bank(const string &email, const int &karbux);
void delete_from_inventory(const string &email, const string &collection, const vector<string> &cards);