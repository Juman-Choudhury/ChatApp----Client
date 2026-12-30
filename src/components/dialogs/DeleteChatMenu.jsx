import { Menu, Stack, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { setIsDeleteMenu } from "../../redux/reducers/misc";
import {
  Delete as DeleteIcon,
  ExitToApp as ExitToAppIcon,
} from "@mui/icons-material";
import { useAsyncMutation } from "../../hooks/hooks";
import {
  useDeleteChatMutation,
  useLeaveGroupMutation,
} from "../../redux/api/api";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const DeleteChatMenu = ({ dispatch, deleteMenuAnchor }) => {
  const navigate = useNavigate();

  const { isDeleteMenu, selectedDeleteChat } = useSelector(
    (state) => state.misc,
  );
  const [deleteChat, _, deleteChatData] = useAsyncMutation(
    useDeleteChatMutation,
  );
  const [leaveGroup, __, leaveGroupData] = useAsyncMutation(
    useLeaveGroupMutation,
  );

  const isGroupChat = selectedDeleteChat.groupChat;
  const closeHandler = () => {
    dispatch(setIsDeleteMenu(false));
    deleteMenuAnchor.current = null;
  };
  const leaveGroupHandler = () => {
    closeHandler();
    leaveGroup("Leaving group....", selectedDeleteChat.chatId);
  };
  const deleteChatHandler = () => {
    closeHandler();
    deleteChat("Deleting chat....", selectedDeleteChat.chatId);
  };

  useEffect(() => {
    (deleteChatData || leaveGroupData) && navigate("/");
  }, [deleteChatData, leaveGroupData, navigate]);
  return (
    <>
      <Menu
        open={isDeleteMenu}
        onClose={closeHandler}
        anchorEl={deleteMenuAnchor.current}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: "center",
        }}
      >
        <Stack
          sx={{
            width: "10rem",
            padding: "0.5rem",
            cursor: "pointer",
          }}
          direction={"row"}
          alignItems={"center"}
          spacing={"0.5rem"}
          onClick={isGroupChat ? leaveGroupHandler : deleteChatHandler}
        >
          {isGroupChat ? (
            <>
              {" "}
              <ExitToAppIcon /> <Typography>Leave Group</Typography>
            </>
          ) : (
            <>
              <DeleteIcon /> <Typography>Delete Chat</Typography>{" "}
            </>
          )}
        </Stack>
      </Menu>
    </>
  );
};

export default DeleteChatMenu;
