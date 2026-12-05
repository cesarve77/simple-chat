import {Meteor} from 'meteor/meteor'
import {check} from 'meteor/check'
import {Match} from 'meteor/check'
import {Chats} from './collections'
import {SimpleChat} from './config'

// Escapes HTML like underscore's _.escape
const htmlEscapes = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;'
}
const escapeHtml = function (string) {
    return String(string).replace(/[&<>"']/g, function (match) {
        return htmlEscapes[match]
    })
}

// Server: insert the message, then run the onNewMessage hook (it may be async)
const insertMessage = async function (msg) {
    msg._id = await Chats.insertAsync(msg)
    await SimpleChat.options.onNewMessage(msg)
    return msg
}

Meteor.methods({
    "SimpleChat.newMessage": function (message, roomId, username, avatar, name, custom) {
        check(message, String);
        check(roomId, String);
        check(username, Match.Maybe(String));
        check(avatar, Match.Maybe(String));
        check(name, Match.Maybe(String));
        check(custom, Match.Any );

        this.unblock()
        if (!SimpleChat.options.allow.call(this, message, roomId, username, avatar, name))
            throw new Meteor.Error(403, "Access deny")
        message=escapeHtml(message)

        const msg={
            message,
            roomId,
            username,
            name,
            sent: !this.isSimulation,
            receivedBy: [],
            receivedAll: false,
            viewedBy: [],
            viewedAll: false,
            userId: this.userId,
            avatar,
            custom,
            date: new Date()
        }
        if (this.isSimulation) {
            // Client stub: minimongo stays synchronous
            msg._id=Chats.insert(msg)
            SimpleChat.options.onNewMessage(msg)
            return msg
        }
        return insertMessage(msg)
    }
});