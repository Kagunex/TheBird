import React from 'react';
import {useThree} from '@react-three/fiber';
import {PerspectiveCamera} from 'three';
import {cameraPose} from '../../animation/cameraPaths';

export const CameraRig:React.FC<{frame:number}>=({frame})=>{
 const {camera}=useThree();const pose=cameraPose(frame);
 const perspective=camera as PerspectiveCamera;
 perspective.position.copy(pose.position);perspective.lookAt(pose.target);perspective.fov=pose.fov;perspective.updateProjectionMatrix();
 return null;
};
