
const config = require("../config/config")
const newDominantSpeaker = require("../utilities/newDominantSpeaker");
//Rooms are not Mediasopu things, MS care about mediastream, transport,
//things like that It doesn;t care, or know about rooms
//Rooms can be inside of clients, clients inside of rooms
//Transport can belong to rooms or client etc

class Room{
    constructor(roomName, workerToUse){
        this.roomName = roomName;
        this.worker = workerToUse;
        this.router = null;

        this.client = [];
        this.activeSpeakerList = []; //adio producers list
        this.activeSpeakerObserver = null;
         
    }
    addClient(client){
        this.client.push(client);
    }
    async createRouter(oi){
        return new Promise(async (resolve,reject)=>{
            this.router = await this.worker.createRouter({
                mediaCodecs:config.routerCodeInfo
            });

      //Creating Observer on router
      this.activeSpeakerObserver = await this.router.createActiveSpeakerObserver({
        interval:300
      })
      
      
      
      //dominant speaker event listening
      this.activeSpeakerObserver.on("dominantspeaker", (ds)=>{
        newDominantSpeaker(ds,this,this.io);
      })
            resolve();
        })
    }
}


module.exports = Room;