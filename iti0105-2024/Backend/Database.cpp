#include "Database.h"
#include <string>
#include <sys/stat.h>
#include <fstream>
#include <ctime>
#include <iostream>
#include "json.hpp"
using namespace std;
using namespace nlohmann;
bool does_file_exist(const string &filename) {
    struct stat buffer{};
    return (stat(filename.c_str(), &buffer)==0);
}
bool does_account_exist(const string &email) {
    const string filename = "Database/Accounts/" + email + ".txt";
    return does_file_exist(filename);
}
json read_from_credentials(const string &email) {
    const string filename = "Database/Accounts/" + email + ".txt";
    if (!does_file_exist(filename)) {
        return {};
    }
    json file;
    ifstream fin(filename.c_str());
    if (!fin.good()) {
        return {};
    }
    fin >> file;
    fin.close();
    return file;
}
void write_to_credentials(const string &email, const string &password) {
    const string filename = "Database/Accounts/" + email + ".txt";
    ofstream fout(filename.c_str());
    if (!fout.good()) {
        return;
    }
    json file;
    file["email"] = email;
    file["password"] = password;
    fout << file.dump(0);
    fout.flush();
    fout.close();
}
bool create_inventory(const string &email, const string &collection) {
    const string tempfile = "Database/Cards/" + collection + "/" + collection + ".json", filename = "Database/Cards/" + collection + "/" + email + ".txt";
    if (!does_file_exist(tempfile)) {
        return false;
    }
    ifstream fin(tempfile.c_str());
    if (!fin.good()) {
        return false;
    }
    json temp;
    fin >> temp;
    fin.close();
    ofstream fout(filename.c_str());
    fout << temp.dump(0);
    fout.flush();
    fout.close();
    return true;
}
void write_to_info(const string &email, const string &nickname) {
    // Pointless function, useful maybe for name changing
    const string filename = "Database/Information/" + email + ".txt";
    ifstream fin(filename.c_str());
    if (!fin.good()) {
        return;
    }
    json temp;
    fin >> temp;
    fin.close();
    ofstream fout(filename.c_str());
    temp["Nickname"] = nickname;
    fout << temp.dump(0);
    fout.flush();
    fout.close();
}
json read_from_info(const string &email) {
    const string filename = "Database/Information/" + email + ".txt";
    if (!does_file_exist(filename)) {
        return {};
    }
    ifstream fin(filename.c_str());
    if (!fin.good()) {
        return {};
    }
    json temp;
    fin >> temp;
    fin.close();
    return temp;
}
int read_from_bank(const string &email) {
    const string filename = "Database/Bank/" + email + ".txt";
    if (!does_file_exist(filename)) {
        return 0;
    }
    ifstream fin(filename.c_str());
    if (!fin.good()) {
        return 0;
    }
    json temp;
    fin >> temp;
    fin.close();
    const int v = temp["Karbux"];
    return v;
}
void write_to_bank(const string &email, const int &karbux) {
    const string filename = "Database/Bank/" + email + ".txt";
    ofstream fout(filename.c_str());
    if (!fout.good()) {
        return;
    }
    json temp;
    temp["Karbux"] = karbux;
    fout << temp.dump(0);
    fout.flush();
    fout.close();
}
void create_account(const string &email, const string &password, const string &nickname) {
    write_to_credentials(email, password);
    const string filename = "Database/Information/" + email + ".txt";
    ofstream fout(filename.c_str());
    if (!fout.good()) {
        return;
    }
    json file, bankfile;
    const time_t timestamp = time(nullptr);
    const tm datetime = *localtime(&timestamp);
    file["Nickname"] = nickname;
    file["Created"] = to_string(datetime.tm_mday) + "/" + to_string(datetime.tm_mon+1) + "/" + to_string(datetime.tm_year+1900);
    fout << file.dump(0);
    fout.flush();
    fout.close();
    write_to_bank(email, 1000);
}
void add_to_inventory(const string &email, const string &collection, const vector<string> &cards) {
    const string filename = "Database/Cards/" + collection + "/" + email + ".txt";
    if (!does_file_exist(filename)) {
        if (!create_inventory(email, collection)) {
            return;
        }
    }
    json temp;
    ifstream fin(filename.c_str());
    if (!fin.good()) {
        return;
    }
    fin >> temp;
    fin.close();
    for (const auto &card : cards) {
        int val = temp[card];
        val++;
        temp[card] = val;
    }
    ofstream fout(filename.c_str());
    if (!fout.good()) {
        return;
    }
    fout << temp.dump(0);
    fout.flush();
    fout.close();
}
void delete_from_inventory(const string &email, const string &collection, const vector<string> &cards) {
    const string filename = "Database/Cards/" + collection + "/" + email + ".txt";
    if (!does_file_exist(filename)) {
        if (!create_inventory(email, collection)) {
            return;
        }
    }
    json temp;
    ifstream fin(filename.c_str());
    if (!fin.good()) {
        return;
    }
    fin >> temp;
    fin.close();
    for (const auto &card : cards) {
        int val = temp[card];
        if (val < 2) {
            continue;
        }
        val--;
        temp[card] = val;
    }
    ofstream fout(filename.c_str());
    if (!fout.good()) {
        return;
    }
    fout << temp.dump(0);
    fout.flush();
    fout.close();
}
json get_inventory(const string &email, const string &collection) {
    const string filename = "Database/Cards/" + collection + "/" + email + ".txt";
    if (!does_file_exist(filename)) {
        if (!create_inventory(email, collection)) {
            return {};
        }
    }
    json file;
    ifstream fin(filename.c_str());
    fin >> file;
    fin.close();
    return file;
}