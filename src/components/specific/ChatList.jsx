import { Stack } from "@mui/material";
import ChatItem from "../shared/ChatItem";

const ChatList = ({
  w = "100%",
  chats = [],
  chatId,
  onlineUsers = [],
  newMessagesAlert = [
    {
      chatId: "",
      count: 0,
    },
  ],
  handleDeleteChat,
}) => {
  console.log("Rendering ChatList with onlineUsers:", onlineUsers);
  return (
    <Stack
      w={w}
      direction={"column"}
      sx={{
        overflow: "auto",
        height: "100%",
      }}
    >
      {chats?.map((data, index) => {
        const { _id, avatar, name, groupChat, members } = data;
        const newMessageAlert = newMessagesAlert.find(
          ({ chatId }) => chatId === _id,
        );
        const isOnline = members?.some((member) => onlineUsers.includes(member));
        console.log(`Chat ${_id} isOnline:`, isOnline);
        return (
          <ChatItem
            index={index}
            newMessageAlert={newMessageAlert}
            isOnline={isOnline}
            avatar={avatar}
            name={name}
            _id={_id}
            groupChat={groupChat}
            key={index}
            sameSender={chatId === _id}
            handleDeleteChat={handleDeleteChat}
          />
        );
      })}
    </Stack>
  );
};

export default ChatList;
