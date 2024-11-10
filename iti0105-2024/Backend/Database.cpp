#include "Database.h"
#include <string>
#include <sys/stat.h>
#include <fstream>
#include "json.hpp"
using namespace std;
using namespace nlohmann;
bool does_file_exist(const string& filename) {
    struct stat buffer{};
    return (stat(filename.c_str(), &buffer)==0);
}
bool does_account_exist(const string& uniid) {
    const string filename = "Database/Accounts/" + uniid + ".txt";
    return does_file_exist(filename);
}
json read_from_credentials(const string& uniid) {
    const string filename = "Database/Accounts/" + uniid + ".txt";
    if (!does_file_exist(filename)) {
        return {};
    }
    json file;
    ifstream f(filename.c_str());
    f >> file;
    f.close();
    return file;
}
void write_to_credentials(const string& uniid, const string& password, const string& nickname) {
    const string filename = "Database/Accounts/" + uniid + ".txt";
    ofstream f(filename.c_str());
    json file;
    file["uniid"] = uniid;
    file["password"] = password;
    file["nickname"] = nickname;
    f << file;
    f.flush();
    f.close();
}