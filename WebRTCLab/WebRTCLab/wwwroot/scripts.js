let stream = null;
let tracks = null;

const constraints = {
    video: true,
    audio: true
};

stopMyVideo = async (videoRef) => {
    console.log('stopMyVideo');
    try {
        if (stream) {
            videoRef.srcObject = null;
        } else {
            console.log('No media stream available. Please call getMedia() first.');
        }

        if (tracks) {
            tracks.forEach(track => track.stop());
        } else {
            console.log('No active tracks to stop.');
        }
    }
    catch (error) {
        console.error('Error stopping video:', error);
    }
}

startMyVideo = async (videoRef) => {
    console.log('startMyVideo');

    await getMedia();

    try {
        // alert('showMyVideo');
        if (stream) {
            videoRef.srcObject = stream;

            tracks = stream.getTracks();
            //console.log(tracks);
        } else {
            console.log('No media stream available.');
        }
    }
    catch (error) {
        console.error('Error starting video:', error);
    }
}

getMedia = async () => {
    console.log('getMedia');
    try {
        stream = await navigator.mediaDevices.getUserMedia(constraints);
        //console.log('Media stream obtained:', stream);
    } catch (error) {
        console.error('Error accessing media devices:', error);
    }
}
