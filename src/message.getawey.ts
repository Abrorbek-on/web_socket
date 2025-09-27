import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { PrismaClient } from "@prisma/client";
import { Server, Socket } from "socket.io";

const prisma = new PrismaClient()

@WebSocketGateway({ cors: { origin: "*" } })

export class MessageGetawey {
    @WebSocketServer()
    server: Server

    handleConnection(client: any) {
        console.log(`Client connected: ${client.id}`);
    }
    @SubscribeMessage('sendMessage')
    async handleMessage(
        @MessageBody() data: { username: string; text: string },
        @ConnectedSocket() client: Socket
    ) {
        const message = await prisma.message.create({
            data: {
                username: data.username,
                text: data.text
            }
        })

        this.server.emit(`newMessage`, message)
    }
}