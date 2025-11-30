import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import estilos from '../Componentes/css/Estilos_Formularios'
import { Picker } from "@react-native-picker/picker";

const Formu_Editar_Producto = () => {

    const [imagen, setImagen] = useState('https://i.pinimg.com/736x/a8/a5/75/a8a575ec422381fcb905a327aecf379b.jpg')

    return(
        <View style={estilos.contenedor_formu_inicio_sesion}>

            <Text style={estilos.titulo_formu_inicio_sesion}>Editar</Text>

            <Image
                source={{ uri: imagen }}
                resizeMode="contain"
                style={estilos.img_formu_registro_productos}
            />
            
            <View style={estilos.caja_inputs_formu_inicio_sesion}>
                <TextInput placeholder="Titulo" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <TextInput placeholder="Descripcion" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <TextInput placeholder="Precio" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <TextInput placeholder="Cantidad" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <TextInput placeholder="Imagen URL" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion} value={imagen} onChangeText={setImagen}/>

                <View style={estilos.caja_rol_registro}>
                    <Picker style={estilos.rol_registro}>
                        <Picker.Item label="Categoria" value=""/>
                        <Picker.Item label="Ropa" value=""/>
                        <Picker.Item label="Electrodomesticos" value=""/>
                    </Picker>
                </View>
            </View>


            

            <View style={estilos.caja_btns_formu_inicio_sesion}>
                <TouchableOpacity style={estilos.btn_editar_formu_editar_producto}>
                    <Text style={estilos.texto_btn_editar_formu_editar_producto}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilos.btn_entrar_formu_inicio_sesion}>
                    <Text style={estilos.texto_btn_entrar_formu_inicio_sesion}>Cancelar</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default Formu_Editar_Producto