"use client"

import { SchematicEmbed as SchematicEmbedComponent } from "@schematichq/schematic-components";

const SchematicEmbed = ({accessToken, componentId} : {accessToken: string, componentId: string} ) => {
//   const componentId = "cmpn_dCt6eHQ9p6v"

  return (
    <SchematicEmbedComponent accessToken={accessToken} id={componentId} />
  )
}

export default SchematicEmbed