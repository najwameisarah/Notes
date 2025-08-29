import { Text, TouchableOpacity, Button} from 'react-native'
import React from 'react'

const CardNote = ({ content, onNavigate, onDelete } : { content: string, onNavigate: () => void; onDelete: () => void; }) => {
  return (
    < TouchableOpacity
        style={{
          borderColor: "black",
          padding: 10,
          borderRadius: 10,
          marginTop: 10,
          paddingHorizontal: 20,
          borderWidth: 1,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",

        }}
        onPress={onNavigate}
      >
        <Text>{content}</Text>
        <Button title="Delete" onPress={onDelete} />
      </TouchableOpacity>
  )
}

export default CardNote