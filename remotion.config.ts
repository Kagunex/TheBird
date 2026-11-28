import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setPixelFormat('yuv420p');
Config.setCodec('h264');
Config.setAudioCodec('aac');
Config.setConcurrency(2);
Config.setChromiumOpenGlRenderer('angle');
