import { createElement, ReactElement } from "react";
import { ScrollView, View } from "react-native";

interface Props {
    scrollEnabled: boolean;
    horizontal: boolean;
    showHorizontalIndicator: boolean;
    showVerticalIndicator: boolean;
    content?: Array<ReactElement & { id?: string }>;
}

export function ScrollableContainer(props: Readonly<Props>): ReactElement {

    const isHorizontal = props.horizontal;

    return (
        <ScrollView
            horizontal={isHorizontal}
            scrollEnabled={props.scrollEnabled}
            showsHorizontalScrollIndicator={props.showHorizontalIndicator}
            showsVerticalScrollIndicator={props.showVerticalIndicator}
            contentContainerStyle={[
                { 
                    flexDirection: isHorizontal ? "row" : "column",
                    minWidth: isHorizontal ? undefined : "100%"
                }
            ]}
        >
            {props.content?.map((widget) => (
                <View key={widget.id || widget.key}>{widget}</View>
            ))}
        </ScrollView>
    );
    
}
