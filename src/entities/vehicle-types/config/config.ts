import type { IConfig } from "regira_modules/vue/entities"
import Entity from "../data/Entity"

const api = "/vehicle-types"

const config: IConfig = {
    id: Entity.name,
    key: "VehicleType",
    requires: [],
    isComplex: true,

    routePrefix: "vehicle-types",
    baseQueryParams: {
        includes: [],
    },
    initialQuery: {},

    overviewTitle: "vehicleTypes",
    detailsTitle: "vehicleType",
    description: "vehicleTypesDescription",
    icon: "bi bi-sign-intersection-t",

    defaultPageSize: 10,

    api, // the *Url settings default to it, searchUrl to api + "/search"
}

export default config
