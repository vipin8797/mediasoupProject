
const newDominantSpeaker = (ds,room,io)=>{
    console.log("AudioDominantSpekare func: ",ds);

    //ds.producer.id = dominant speakers's audio id
    const dominantAudioPid = ds.producer.id;

    //check if ,anyone already exist in activeSpeaker list of Room
    const i = room.activeSpeakerList.findIndex(pid => pid === dominantAudioPid);

    if(i > -1){
        //if alreay exist then put at first place
        const[pid] = room.activeSpeakerList.splice(i,1)
        room.activeSpeakerList.unshift(pid);
    }else{
        //if new then push it to fist
        room.activeSpeakerList.unshift(dominantAudioPid);
    }

    //TODO: updateActiveSpeakers() - pause/unpause/new transport
    console.log("activeSpeakerList: ",room.activeSpeakerList);
}


module.exports = newDominantSpeaker