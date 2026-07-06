import { HOST } from 'app/config/constants';
import { IAppFile } from 'app/model/app-file.model';
import { toast } from 'react-toastify';

export const FILE_UPLOAD_URL = '/api/v1/files';
export const FILE_DELETE_URL = '/api/v1/files/force-delete';
export const IMAGE_HOLDER = 'content/images/holder.webp';

export type YoFile = {
  id: string;
  fileType: string;
  sizeInString: string;
  isImage?: boolean;
  isVideo?: boolean;
  content: File;
  uploaded: boolean;
  uploadSuccess: boolean;
  errorMessgae: string;
  appFile?: IAppFile;
};
var fSExt = new Array('Bytes', 'KB', 'MB', 'GB');

const convertFileSizeToString = (size: number): string => {
  let i = 0;
  while (size > 900) {
    size /= 1024;
    i++;
  }
  return Math.round(size * 100) / 100 + ' ' + fSExt[i];
};

const ACCEPT_IMAGE_TYPE = ['image/png', 'image/jpeg', 'image/gif', 'video/mp4', 'video/mpeg'];
const ACCEPT_VIDEO_TYPE = ['video/mp4', 'video/mpeg'];
const ACCEPT_DOCS_TYPE = [''];
const ACCEPT_FILE_TYPE = [...ACCEPT_IMAGE_TYPE, ...ACCEPT_VIDEO_TYPE, ...ACCEPT_DOCS_TYPE];

const ACCEPT_FILE_SIZE_IN_BYTE = 35242880; //5MB

export const validateFiles = (fileList: Array<File>): Array<YoFile> => {
  const ret: Array<YoFile> = [];
  for (let index = 0; index < fileList.length; index++) {
    const element = fileList[index];
    const val = validateFile(element);
    if (val !== null) {
      ret.push(val);
    } else {
      continue;
    }
  }
  return ret;
};

export const validateFile = (f: File): YoFile => {
  const isImage = ACCEPT_IMAGE_TYPE.includes(f.type);
  const isVideo = ACCEPT_VIDEO_TYPE.includes(f.type);
  const isDoc = ACCEPT_DOCS_TYPE.includes(f.type);

  if (!isImage && !isVideo && !isDoc) {
    toast.error(`File ${f.name} not a valid file`);
  }

  if (f.size > ACCEPT_FILE_SIZE_IN_BYTE) {
    toast.error(`File ${f.name} too big`);
  }

  return {
    id: `${f.name}-${Date.now()}`,
    fileType: f.type,
    sizeInString: convertFileSizeToString(f.size),
    content: f,
    isImage: isImage,
    isVideo: isVideo,
    uploaded: false,
    uploadSuccess: false,
    errorMessgae: '',
  };
};

export const buildImageUrl = (id?: string) => {
  return id ? `${HOST}api/v1/files/serve/${id}` : null;
};
