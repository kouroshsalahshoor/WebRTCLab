let stream = null;

const constraints = {
    video: true,
    audio: true
};

showMyVideo = async (videoRef) => {
    console.log('showMyVideo');
    // alert('showMyVideo');
    if (stream) {
        videoRef.srcObject = stream;

        const tracks = stream.getTracks();
        console.log(tracks);
    } else {
        console.log('No media stream available. Please call getMedia() first.');
    }
}

getMedia = async () => {
    console.log('getMedia');
    try {
        stream = await navigator.mediaDevices.getUserMedia(constraints);
        //console.log('Media stream obtained:', stream);
    } catch {
        console.log('User denied access to media devices.');
    }
}
