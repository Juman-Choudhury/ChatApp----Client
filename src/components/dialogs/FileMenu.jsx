import { ListItemText, Menu, MenuItem, MenuList, Tooltip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setIsFileMenu, setUploadingLoader } from "../../redux/reducers/misc";
import {
  Image as ImageIcon,
  AudioFile as AudioFileIcon,
  VideoFile as VideoFileIcon,
  UploadFile as UploadFileIcon,
} from "@mui/icons-material";
import { useRef } from "react";
import toast from "react-hot-toast";
import { useSendAttachmentsMutation } from "../../redux/api/api";

const FileMenu = ({ anchorEl, chatId }) => {
  const imageRef = useRef(null);
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const fileRef = useRef(null);

  const dispatch = useDispatch();

  const { isFileMenu } = useSelector((state) => state.misc);

  const closeFileMenu = () => dispatch(setIsFileMenu(false));

  const selectImage = () => imageRef.current?.click();
  const selectAudio = () => audioRef.current?.click();
  const selectVideo = () => videoRef.current?.click();
  const selectFile = () => fileRef.current?.click();

const [sendAttachments] = useSendAttachmentsMutation();

  const fileChangeHandler = async (e, key) => {
    const files = Array.from(e.target.files);

    if (!files.length) return;

    if (files.length > 5)
      return toast.error(
        `You can only upload a maximum of 5 ${key} at a time.`,
      );

    dispatch(setUploadingLoader(true));

    const toastId = toast.loading(`Uploading ${key}...`);
    closeFileMenu();
    try {
      const formData = new FormData();
      formData.append("chatId", chatId);
      files.forEach((file) => formData.append("files", file));

      const res = await sendAttachments(formData);

      if(res.data) toast.success(`${key} sent successfully!`, { id: toastId });
      else toast.error(`Failed to send ${key}.`, { id: toastId });

      console.log(res.error)
    } catch (error) {
      toast.error(error.message, { id: toastId });
    } finally {
      dispatch(setUploadingLoader(false));
    }
  };
  return (
    <Menu anchorEl={anchorEl} open={isFileMenu} onClose={closeFileMenu}>
      <div style={{ width: "10rem" }}>
        <MenuList>
          <MenuItem onClick={selectImage}>
            <Tooltip title="Image">
              <ImageIcon />
            </Tooltip>
            <ListItemText sx={{ marginLeft: "0.5rem" }} primary="Image" />
            <input
              type="file"
              accept="image/*"
              multiple
              style={{ display: "none" }}
              onChange={(e) => fileChangeHandler(e, "Image")}
              ref={imageRef}
            />
          </MenuItem>
          <MenuItem onClick={selectAudio}>
            <Tooltip title="Audio">
              <AudioFileIcon />
            </Tooltip>
            <ListItemText sx={{ marginLeft: "0.5rem" }} primary="Audio" />
            <input
              type="file"
              accept="audio/*"
              multiple
              style={{ display: "none" }}
              onChange={(e) => fileChangeHandler(e, "Audio")}
              ref={audioRef}
            />
          </MenuItem>
          <MenuItem onClick={selectVideo}>
            <Tooltip title="Video">
              <VideoFileIcon />
            </Tooltip>
            <ListItemText sx={{ marginLeft: "0.5rem" }} primary="Video" />
            <input
              type="file"
              accept="video/*"
              multiple
              style={{ display: "none" }}
              onChange={(e) => fileChangeHandler(e, "Video")}
              ref={videoRef}
            />
          </MenuItem>
          <MenuItem onClick={selectFile}>
            <Tooltip title="File">
              <UploadFileIcon />
            </Tooltip>
            <ListItemText sx={{ marginLeft: "0.5rem" }} primary="Files" />
            <input
              type="file"
              multiple
              style={{ display: "none" }}
              onChange={(e) => fileChangeHandler(e, "File")}
              ref={fileRef}
            />
          </MenuItem>
        </MenuList>
      </div>
    </Menu>
  );
};

export default FileMenu;
