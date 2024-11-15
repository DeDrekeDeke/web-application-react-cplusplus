#ifndef BLOWFISHCRYPT_H
#define BLOWFISHCRYPT_H

#include <string>

namespace bcrypt {

    std::string generateHash(const std::string & password , unsigned rounds = 10 );

    bool validatePassword(const std::string & password, const std::string & hash);

}

#endif // BLOWFISHCRYPT_H