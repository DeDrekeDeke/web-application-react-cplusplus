#ifndef TCPSERVER_H
#define TCPSERVER_H
#include <winsock.h>
#include <string>
using namespace std;
namespace http {
    class TcpServer {
        public:
            TcpServer(std::string ip_address, int port);
            ~TcpServer();
            void startListen();
        private:
            string m_ip_address, m_serverMessage;
            int m_port, m_incomingMessage, m_socketAddress_len;
            SOCKET m_socket, m_new_socket;
            sockaddr_in m_socketAddress;
            WSADATA m_wsaData;
            int startServer();
            void closeServer();
            void acceptConnection(SOCKET &new_socket);
            std::string buildResponse();
            void sendResponse();
    };
}
#endif
