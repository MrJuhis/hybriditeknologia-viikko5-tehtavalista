import React from 'react';
import {Appbar} from 'react-native-paper';
import { StackHeaderProps } from '@react-navigation/stack';
import {StyleSheet} from "react-native";

export default function AppBar({ navigation, back, route }: StackHeaderProps) {
    return (
        <Appbar.Header style={{backgroundColor: "black"}}>
            <Appbar.Content titleStyle={{color: "white"}} title={route.name} />
            {back ? (
                <Appbar.BackAction
                    onPress={navigation.goBack}
                    style={{backgroundColor: "white"}}
                />
            ) : (
                <Appbar.Action
                    icon="arrow-right"
                    style={{backgroundColor: "white"}}
                    onPress={() => navigation.navigate('Details')}
                />
            )}
        </Appbar.Header>
    );
}

const style = StyleSheet.create({
    bar: {
        backgroundColor: "black",
        color: "white",
    },
});
