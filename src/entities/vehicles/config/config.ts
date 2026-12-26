import type { IConfig } from "regira_modules/vue/entities"
import Entity from "../data/Entity"

const api = "/vehicles"

const config: IConfig = {
    id: Entity.name,
    key: "Vehicle",
    requires: [],
    isComplex: true,

    routePrefix: "vehicles",
    baseQueryParams: {
        includes: ["Brand", "VehicleType"],
    },
    initialQuery: {},

    overviewTitle: "vehicles",
    detailsTitle: "vehicle",
    description: "vehiclesDescription",
    icon: "bi bi-car-front",

    defaultPageSize: 10,

    api, // the *Url settings default to it, searchUrl to api + "/search"
}

export default config
