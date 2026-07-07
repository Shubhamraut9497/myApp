import { Image, type ImageSourcePropType } from "react-native"

export default function Logo({ source }: { source: ImageSourcePropType }) {
    return (
        <Image
            source={source}
            className="w-48 h-48"
            resizeMode="contain"
        />
    )
}