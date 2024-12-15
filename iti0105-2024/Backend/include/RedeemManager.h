#pragma once
#include <string>
using namespace std;
string create_redeem_code(const int &hours, const int &minutes);
bool validate_redeem_code(const string &redeem_code);
bool does_redeem_code_exist(const string &redeem_code);
bool has_redeem_code_been_already_used(const string &redeem_code, const string &email);
bool redeem_redeem_code(const string &redeem_code, const string &email);