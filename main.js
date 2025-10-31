class House {
    constructor() {
        if (House.instance) return House.instance;
        this.devices = [];
        this.users = [];
        this.chatRoom = new HouseChatRoom();
        House.instance = this;
    }

    addDevice(device) {
        this.devices.push(device);
    }

    addUser(user) {
        this.users.push(user);
        user.setChatRoom(this.chatRoom);
    }
}

const myHouse = new House();

class Light {
    turnOn() { console.log("Light ON"); this.isOn = true; }
    turnOff() { console.log("Light OFF"); this.isOn = false; }
}

class Door {
    lock() { console.log("Door locked"); this.isLocked = true; }
    unlock() { console.log("Door unlocked"); this.isLocked = false; }
}

class LightOnCommand { constructor(light) { this.light = light; } execute() { this.light.turnOn(); } }
class LightOffCommand { constructor(light) { this.light = light; } execute() { this.light.turnOff(); } }
class DoorLockCommand { constructor(door) { this.door = door; } execute() { this.door.lock(); } }
class DoorUnlockCommand { constructor(door) { this.door = door; } execute() { this.door.unlock(); } }

class RemoteControl {
    pressButton(command) { command.execute(); }
}

class SmartHomeFacade {
    constructor(light, door) {
        this.light = light;
        this.door = door;
    }

    leaveHome() {
        new LightOffCommand(this.light).execute();
        new DoorLockCommand(this.door).execute();
        console.log("Sound OFF");
    }

    arriveHome() {
        new LightOnCommand(this.light).execute();
        new DoorUnlockCommand(this.door).execute();
        console.log("Music ON");
    }
}

class HouseChatRoom {
    constructor() { this.users = []; }
    register(user) { this.users.push(user); }
    send(message, from, to = null) {
        if (to) to.receive(message, from);
        else this.users.forEach(u => { if (u !== from) u.receive(message, from); });
    }
}

class User {
    constructor(name) { this.name = name; }
    setChatRoom(chatRoom) { chatRoom.register(this); this.chatRoom = chatRoom; }
    send(message, to = null) { this.chatRoom.send(message, this, to); }
    receive(message, from) { console.log(`${from.name} -> ${this.name}: ${message}`); }
}

class HeatingSystem {
    setStrategy(strategy) { this.strategy = strategy; }
    heat() { this.strategy.heat(); }
}

class EcoMode { heat() { console.log("Heating in ECO mode"); } }
class ComfortMode { heat() { console.log("Heating in COMFORT mode"); } }

class TemperatureSensor {
    constructor() { this.subscribers = []; this.temperature = 20; }
    subscribe(sub) { this.subscribers.push(sub); }
    setTemperature(temp) {
        this.temperature = temp;
        this.subscribers.forEach(s => s.update(temp));
    }
}

class HeatingObserver {
    update(temp) {
        if (temp < 18) console.log("Heating ON due to low temperature");
        else console.log("Temperature is fine, heating OFF");
    }
}

class LightProxy {
    constructor(light, door) { this.light = light; this.door = door; }
    turnOff() {
        if (!this.door.isLocked) console.log("Cannot turn off light: door is unlocked!");
        else this.light.turnOff();
    }
}

class LogCommand {
    constructor(command) { this.command = command; }
    execute() {
        console.log(">>> Command start");
        this.command.execute();
        console.log("<<< Command end");
    }
}

class OldLight {
    oldTurnOn() { console.log("OLD LIGHT ON"); }
    oldTurnOff() { console.log("OLD LIGHT OFF"); }
}

class LightAdapter {
    constructor(oldLight) { this.oldLight = oldLight; }
    turnOn() { this.oldLight.oldTurnOn(); }
    turnOff() { this.oldLight.oldTurnOff(); }
}

