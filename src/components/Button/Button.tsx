import { Pressable, Text } from "react-native";


export default function Button({ text }: { text: string }) {
    return <Pressable
        className="bg-primary h-14 rounded-2xl items-center justify-center"
    >
        <Text className="text-white text-lg font-semibold">
            {text}
        </Text>
    </Pressable>
}