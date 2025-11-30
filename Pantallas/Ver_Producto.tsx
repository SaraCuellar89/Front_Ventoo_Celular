import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Encabezado from "../Componentes/Encabezado";
import Menu from "../Componentes/Menu";
import estilos from '../Pantallas/css/Estilos_Principal';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from "../App";
import Info_Producto from "../Componentes/Info_Producto";
import Formu_Resenas from "../Componentes/Formu_Resenas";
import Tarjeta_Producto from "../Componentes/Tarjeta_Producto";
import Tarjeta_Resena from "../Componentes/Tarjeta_Resena";

type navigationProp = NativeStackNavigationProp<RootStackParamList, "Principal">;

const Ver_Producto = () => {

    const navigation = useNavigation<navigationProp>();

    return(
        <SafeAreaView style={{ flex: 1, backgroundColor: '#153B40' }}>

            <ScrollView
                style={{ flex: 1, backgroundColor: '#F2B279'}}
                showsVerticalScrollIndicator={true}
                keyboardShouldPersistTaps="handled"
            >

                <View>
                    <Encabezado/>

                    <TouchableOpacity style={estilos.btn_ver} onPress={() => navigation.goBack()}>
                        <Text style={estilos.texto_btn_ver}>{'<<'} Regresar</Text>
                    </TouchableOpacity>

                    <Info_Producto/>

                    <Text style={estilos.texto_ver_producto}>Mas del vendedor</Text>

                    <View style={estilos.contenedor_tarjetas_inicio}>
                        <ScrollView
                            style={estilos.caja_tarjetas_inicio}
                            showsVerticalScrollIndicator={false}
                            horizontal={true}    
                            nestedScrollEnabled={true}
                        >
                            <Tarjeta_Producto/>
                            <Tarjeta_Producto/>
                            <Tarjeta_Producto/>
                        </ScrollView>
                    </View>

                    <Text style={estilos.texto_ver_producto}>Opiniones</Text>

                    <View style={estilos.caja_ver_productos}>

                        <Formu_Resenas/>

                        <View style={estilos.opinion_ver_productos}>
                            <Text style={estilos.puntuacion_ver_productos}>5.0</Text>
                            <Text style={estilos.estrellas_ver_productos}>★★★★★</Text>
                        </View>

                        <View style={estilos.caja_resenas_ver_productos}>
                            <Tarjeta_Resena/>
                            <Tarjeta_Resena/>
                        </View>

                    </View>
                    
                </View>
                
            </ScrollView>

            <Menu/>
           
        </SafeAreaView>
    )
}

export default Ver_Producto