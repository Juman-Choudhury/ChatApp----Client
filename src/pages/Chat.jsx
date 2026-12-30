import {
  AttachFile as AttachFileIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import { IconButton, Skeleton, Stack } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import FileMenu from "../components/dialogs/FileMenu";
import AppLayout from "../components/Layout/AppLayout";
import MessageComponent from "../components/shared/MessageComponent";
import { Inputbox } from "../components/styles/styledComponents";
import { grayColor, orange } from "../constants/color";
import {
  ALERT,
  CHAT_JOINED,
  CHAT_LEFT,
  NEW_MESSAGE,
  START_TYPING,
  STOP_TYPING,
} from "../constants/events";
import { useError, useSocketEvent } from "../hooks/hooks";
import { useChatDetailsQuery, useGetMessagesQuery } from "../redux/api/api";
import { getSocket } from "../socket";
import { useInfiniteScrollTop } from "6pp";
import { useDispatch } from "react-redux";
import { setIsFileMenu } from "../redux/reducers/misc";
import { removeNewMessageAlert } from "../redux/reducers/chat";
import { TypingLoader } from "../components/Layout/Loaders";
import { useNavigate } from "react-router-dom";

const Chat = ({ chatId, user }) => {
  const containerRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const bottomRef = useRef(null);
  const socket = getSocket();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [page, setPage] = useState(1);
  const [iAmTyping, setIAmTyping] = useState(false);
  const [userIsTyping, setUserIsTyping] = useState(false);

  const [fileMenuAnchor, setFileMenuAnchor] = useState(null);
  const chatDetails = useChatDetailsQuery({ chatId, skip: !chatId });
  const oldMessagesChunk = useGetMessagesQuery(
    { chatId, page },
    { skip: !chatId },
  );

  const errors = [
    { isError: chatDetails.isError, error: chatDetails.error },
    { isError: oldMessagesChunk.isError, error: oldMessagesChunk.error },
  ];

  const { data: oldMessages, setData: setOldMessages } = useInfiniteScrollTop(
    containerRef,
    oldMessagesChunk.data?.totalPages,
    page,
    setPage,
    oldMessagesChunk.data?.messages,
  );

  const members = chatDetails.data?.chat?.members;

  const messageOnChangeHandler = (e) => {
    setMessage(e.target.value);
    if (!iAmTyping) {
      socket.emit(START_TYPING, { members, chatId });
      setIAmTyping(true);
    }
    typingTimeoutRef.current && clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit(STOP_TYPING, { members, chatId });
      setIAmTyping(false);
    }, 2000);
  };

  const handleFileOpen = (e) => {
    dispatch(setIsFileMenu(true));
    setFileMenuAnchor(e.currentTarget);
  };

  const sendMessageHandler = (e) => {
    e.preventDefault();
    if (!message.trim()) return; // Prevent sending empty messages
    //Emiting message to the server
    socket.emit(NEW_MESSAGE, { chatId, members, message });
    setMessage("");
  };

  useEffect(() => {
    dispatch(removeNewMessageAlert(chatId));
    socket.emit(CHAT_JOINED,{userId:user._id,members});
    return () => {
      setMessages([]);
      setPage(1);
      setOldMessages([]);
      socket.emit(CHAT_LEFT, {userId:user._id,members});
    };
  }, [chatId]);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages]);
  const handleNewMessage = useCallback(
    (data) => {
      if (data.chatId !== chatId) return; // Ignore messages not related to the current chat
      setMessages((prevMessages) => [...prevMessages, data.message]);
    },
    [chatId],
  );

  useEffect(() => {
    if (chatDetails.isError) return navigate("/");
  }, [chatDetails.isError, navigate]);

  const handleAlert = useCallback(
    (data) => {
      if (data.chatId !== chatId) return; // Ignore alerts not related to the current chat
      const { message } = data;
      const messegeForAlert = {
        content: message,
        sender: {
          _id: Math.random().toString().slice(2, 12),
          name: "Admin",
        },
        chat: chatId,
        createdAt: new Date().toISOString(),
      };
      setMessages((prevMessages) => [...prevMessages, messegeForAlert]);
    },
    [chatId],
  );

  const startTypingListener = useCallback(
    (data) => {
      if (data.chatId !== chatId) return; // Ignore typing events not related to the current chat
      setUserIsTyping(true);
    },
    [chatId],
  );

  const stopTypingListener = useCallback(
    (data) => {
      if (data.chatId !== chatId) return; // Ignore typing events not related to the current chat
      setUserIsTyping(false);
    },
    [chatId],
  );

  const eventHandlers = {
    [NEW_MESSAGE]: handleNewMessage,
    [ALERT]: handleAlert,
    [START_TYPING]: startTypingListener,
    [STOP_TYPING]: stopTypingListener,
  };
  useSocketEvent(socket, eventHandlers);

  useError(errors);

  const allMessages = [...oldMessages, ...messages].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  );
  return chatDetails.isLoading ? (
    <Skeleton />
  ) : (
    <>
      <Stack
        ref={containerRef}
        boxSizing={"border-box"}
        padding={"1rem"}
        spacing={"1rem"}
        bgcolor={grayColor}
        height={"90%"}
        sx={{ overflowX: "hidden", overflowY: "auto" }}
      >
        {allMessages.map((i) => (
          <MessageComponent key={i._id} message={i} user={user} />
        ))}

        {userIsTyping && <TypingLoader />}
        <div ref={bottomRef} />
      </Stack>
      <form style={{ height: "10%" }} onSubmit={sendMessageHandler}>
        <Stack
          direction={"row"}
          height={"100%"}
          alignItems={"center"}
          padding={"1rem"}
          position={"relative"}
        >
          <IconButton
            sx={{
              position: "absolute",
              left: "1.5rem",
              rotate: "30deg",
            }}
            onClick={handleFileOpen}
          >
            <AttachFileIcon />
          </IconButton>

          <Inputbox
            placeholder="Type Message Here....."
            value={message}
            onChange={messageOnChangeHandler}
          />

          <IconButton
            type="submit"
            sx={{
              rotate: "-30deg",
              bgcolor: orange,
              color: "white",
              marginLeft: "1rem",
              padding: "0.5rem",
              "&:hover": { bgcolor: "error.dark" },
            }}
          >
            <SendIcon />
          </IconButton>
        </Stack>
      </form>
      <FileMenu anchorEl={fileMenuAnchor} chatId={chatId} />
    </>
  );
};

export default AppLayout()(Chat);
