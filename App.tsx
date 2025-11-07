import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedCode, setScannedCode] = useState<string |null>(null);
  const [scanned, setScanned] = useState(false); 


  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const handleBarcodeScanned = ({ data, type }: { data: string; type: string }) => {
    if (scanned) {
      return;
    }
    setScanned(true);
    setScannedCode(`${data}`);
    console.log(`Scanned ${type}: ${data}`);
  };

  const handleScanAgain = () => {
    setScanned(false);
    setScannedCode(null);
  }

  return (
    <View style={styles.container}>
      <CameraView 
      style={styles.camera}
      onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      barcodeScannerSettings={{
          barCodeTypes: ['ean-8', 'ean-13'],
      }}
       />
      <View style={styles.buttonContainer}>
        {scannedCode && (
          <View style={styles.resultBox}>
            <Text style={styles.text}>Barcode: {scannedCode}</Text>
            <TouchableOpacity style={styles.button} onPress={handleScanAgain}>
              <Text style={styles.text}>SCAN AGAIN</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    width: '100%',
    alignItems: 'center',
  },
  resultBox: {
    backgroundColor: '#000',
    opacity: 0.7,
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
    width: '80%',
  },
  button: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
});