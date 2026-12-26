import type { IConfig } from "regira_modules/vue/entities"
import Entity from "../data/Entity"

const api = "/intervention-operators"

const config: IConfig = {
    id: Entity.name,
    key: "InterventionOperator",
    requires: [],
    isComplex: true,

    routePrefix: "intervention-operators",
    baseQueryParams: {
        includes: ["Addresses", "ContactData"],
    },
    initialQuery: {},

    overviewTitle: "suppliers",
    detailsTitle: "supplier",
    description: "suppliersDescription",
    icon: "bi bi-person-gear",

    defaultPageSize: 10,

    api, // the *Url settings default to it, searchUrl to api + "/search"
}

export default config
