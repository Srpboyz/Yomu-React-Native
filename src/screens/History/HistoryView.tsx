import { memo } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import { Image, useImage } from "expo-image";
import { MangaHistory, ReduxState } from "../../types";

interface Props {
    history: MangaHistory;
    onPress(): void
}

const HistoryView = ({ history, ...props }: Props) => {
    const httpAddress = useSelector((state: ReduxState) => state.httpAddress)
    const image = useImage(`${httpAddress}/manga/${history.manga.id}/thumbnail`)

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={props.onPress}>
            <View style={{ flexDirection: "row", paddingHorizontal: 17, paddingVertical: 10 }}>
                {image !== null
                    ? <Image
                        style={{ marginRight: 10, width: 45, height: 70, borderRadius: 5 }}
                        source={image}
                        cachePolicy="memory"
                        priority="low"
                    />
                    : <View
                        style={{
                            width: 30,
                            height: 30,
                            marginRight: 10,
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                    >
                        <ActivityIndicator size="large" color="white" />
                    </View>
                }
                <View style={{ flexDirection: "column", flex: 1 }}>
                    <Text
                        numberOfLines={2}
                        ellipsizeMode="tail"
                        style={{
                            color: "white",
                            fontSize: 15,
                            fontWeight: "bold",
                            flexWrap: "wrap",
                            margin: 0,
                            padding: 0,
                        }}>
                        {history.manga.title}
                    </Text>
                    <Text
                        numberOfLines={2}
                        ellipsizeMode="tail"
                        style={{
                            color: "gray",
                            fontSize: 12,
                            fontWeight: "bold",
                            flexWrap: "wrap",
                            margin: 0,
                            padding: 0,
                        }}>
                        Last Opened {new Date(history.opened * 1000).toLocaleString()}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}


export default memo(HistoryView)