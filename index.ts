import { Aedes } from "aedes";
import { Client } from "cil-db";
import { Server } from "cil-gw";
import type { UUID } from "cilivea-value";
import { createServer } from "net";
const EdgeHost = "mqtt://127.0.0.1";
const EdgePort = 1884;

const s = new Server(EdgeHost, EdgePort, {});

const DataHost = "mqtt://127.0.0.1";
const DataPort = 1886;
const c = new Client(DataHost, DataPort, {});

s.on_block_value_received((gwid, bkid, name, val) => {
    c.push_block_data(gwid as UUID, bkid as UUID, name, val, 2);
    console.log("pushing up block data", gwid, bkid, name, val);
});

s.on_gateway_value_received((gwid, name, val) => {
    c.push_gateway_data(gwid as UUID, name, val, 2);
    console.log("pushing up gateway data", gwid, name, val);
});

const aedes_broker = await Aedes.createBroker({});
const server = createServer(aedes_broker.handle);

server.listen(EdgePort, () => {
    console.log(`[MQTT] Listening on port ${EdgePort}`);
});
