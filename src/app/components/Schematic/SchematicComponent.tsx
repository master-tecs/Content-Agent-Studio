import { getTemporaryAccessToken } from "../../../actions/GetTemporaryAccessToken";
import SchematicEmbed from "./SchematicEmbed";

export default async function SchematicComponent({componentId}: {componentId: string}) {
    if (!componentId) {
        return null;
    } 

    const accessToken = await getTemporaryAccessToken();

    if (!accessToken) {
        throw new Error("Access token not found");
    }

  return (
    <SchematicEmbed accessToken={accessToken} componentId={componentId} />
  )
}