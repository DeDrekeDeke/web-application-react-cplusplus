#include "Database.h"
#include <string>
#include <sys/stat.h>
#include <fstream>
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
void write_to_credentials(const string &email, const string &password, const string &nickname) {
    const string filename = "Database/Accounts/" + email + ".txt";
    ofstream fout(filename.c_str());
    if (!fout.good()) {
        return;
    }
    json file;
    file["email"] = email;
    file["password"] = password;
    file["nickname"] = nickname;
    fout << file.dump(0);
    fout.flush();
    fout.close();
}
void create_inventory(const string &email, const string &collection) {
    const string tempfile = "Database/Cards/" + collection + "/" + collection + ".json", filename = "Database/Cards/" + collection + "/" + email + ".txt";
    ifstream fin(tempfile.c_str());
    if (!fin.good()) {
        return;
    }
    json temp;
    fin >> temp;
    fin.close();
    ofstream fout(filename.c_str());
    fout << temp.dump(0);
    fout.flush();
    fout.close();
}
void update_inventory(const string &email, const string &collection, const string &card) {
    const string filename = "Database/Cards/" + collection + "/" + email + ".txt";
    if (!does_file_exist(filename)) {
        create_inventory(email, collection);
    }
    json temp;
    ifstream fin(filename.c_str());
    if (!fin.good()) {
        return;
    }
    fin >> temp;
    fin.close();
    int val = temp[card];
    val++;
    temp[card] = val;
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
        create_inventory(email, collection);
    }
    if (!does_file_exist(filename)) {
        return {};
    }
    json file;
    ifstream fin(filename.c_str());
    fin >> file;
    fin.close();
    return file;
}