import { type AxiosWithFilesInstance } from "regira_modules/vue/http"
import { EntityServiceBase, liftDates, type IConfig } from "regira_modules/vue/entities"
import { insertWithAttachments, updateWithAttachments } from "../../entity-attachments"
import Entity from "./Entity"

export class EntityService extends EntityServiceBase<Entity> {
    constructor(axios: AxiosWithFilesInstance, config: IConfig) {
        super(axios, config)
        console.debug("InterventionService", this, { config })
    }

    override async insert(item: Entity): Promise<Entity | undefined> {
        return await insertWithAttachments(this.config.api, item, async () => await super.insert(item))
    }
    override async update(item: Entity): Promise<Entity | undefined> {
        return await updateWithAttachments(this.config.api, item, async () => await super.update(item))
    }

    protected override processItem(item: Entity | undefined) {
        item = super.processItem(item)

        if (item != null) {
            liftDates(item, "interventionDate")
            if (item.invoice) liftDates(item.invoice, "invoiceDate")
        }

        return item
    }
    override toEntity(item: object): Entity {
        return item instanceof Entity ? item : Object.assign(this.createInstance(Entity as new () => Entity), item || {})
    }
}

export default EntityService
