import React, { ChangeEvent, DragEvent, SyntheticEvent, useEffect, useRef, useState } from 'react';
import { Box, ButtonBase, CircularProgress, CircularProgressProps, IconButton, Stack, SxProps, Theme, Typography } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import CloseIcon from '@mui/icons-material/Close';
import { IAppFile } from 'app/model/app-file.model';
import { FILE_UPLOAD_URL, FILE_DELETE_URL, buildImageUrl, IMAGE_HOLDER } from 'app/shared/util/file-utils';

export type YoImageUploadProps = {
  label?: string;
  onFileUploaded?: (file: IAppFile) => void;
  value?: IAppFile;
  wrapperSx?: SxProps<Theme>;
  noDelete?: boolean;
  isCompress?: boolean;
};

export function YoImageUpload(props: YoImageUploadProps) {
  const { label, onFileUploaded = () => {}, value, noDelete = false, isCompress = true, ...other } = props;

  const [dragActive, setDragActive] = useState<boolean>(false);
  const inputFileRef = useRef(null);
  const [currentFile, setCurrentFile] = useState<IAppFile>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (value) {
      setCurrentFile(value);
    }
  }, [value]);

  const handleSelectFile = (e: SyntheticEvent) => {
    if (inputFileRef && inputFileRef.current) {
      inputFileRef.current.click();
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setDragActive(false);
      uploadImageToServer(e.dataTransfer.files[0]);
    }
  };

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      uploadImageToServer(e.target.files[0]);
    }
  };

  const handleDeleteFile = () => {
    deleteFileFromServer(currentFile);
  };

  const uploadImageToServer = (fileContent: any) => {
    const formData = new FormData();
    formData.append('file', fileContent);
    axios
      .post<IAppFile>(`${FILE_UPLOAD_URL}${!isCompress ? '?isCompress=false' : ''}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: progressEvent => {
          const progress = (progressEvent.loaded / progressEvent.total) * 100;
          setProgress(progress);
        },
      })
      .then(rel => {
        if (rel.status === 201) {
          setCurrentFile(rel.data);
          onFileUploaded(rel.data);
          setProgress(0);
        }
      })
      .catch(err => {
        toast.error(`Upload file error: ${err}`);
        setProgress(0);
      });
  };

  const deleteFileFromServer = (appFile: IAppFile) => {
    axios
      .delete(`${FILE_DELETE_URL}/${appFile.id}`)
      .then(rel => {
        if (rel.status === 200) {
          setCurrentFile(null);
          onFileUploaded(null);
        }
      })
      .catch(err => {
        toast.error(`Delet file error: ${err}`);
      });
  };

  return (
    <Box sx={[{ pl: 1, pr: 1, maxWidth: '250px' }, ...(Array.isArray(props.wrapperSx) ? props.wrapperSx : [props.wrapperSx])]}>
      <ButtonBase onClick={handleSelectFile}>
        <Box
          onDrop={handleDrop}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          sx={{
            backgroundColor: dragActive ? '#9AC1FF' : '#D5D5D5',
            minHeight: 60,
            borderRadius: 2,
            paddingLeft: 2,
            paddingRight: 2,
            paddingTop: 2,
            paddingBottom: 2,
          }}
        >
          <input
            type="file"
            onChange={handleFileChange}
            ref={inputFileRef}
            multiple={false}
            style={{ display: 'none' }}
            accept="image/png,image/jpeg,image/gif,video/mp4,video/mpeg"
          />
          <Stack direction="column" spacing={1}>
            <img width="100%" height="auto" src={currentFile ? buildImageUrl(currentFile.storageId) : IMAGE_HOLDER} />
          </Stack>
        </Box>
      </ButtonBase>
      <Stack alignItems="center">
        <Typography textAlign="center">{props.label}</Typography>
        {progress > 0 && <CircularProgressWithLabel value={progress} />}
        {currentFile && !noDelete && (
          <IconButton onClick={handleDeleteFile} color="error">
            <CloseIcon />
          </IconButton>
        )}
      </Stack>
    </Box>
  );
}

export default YoImageUpload;

function CircularProgressWithLabel(props: CircularProgressProps & { value: number }) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress variant="determinate" {...props} />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="caption" component="div" color="text.secondary">{`${Math.round(props.value)}%`}</Typography>
      </Box>
    </Box>
  );
}
