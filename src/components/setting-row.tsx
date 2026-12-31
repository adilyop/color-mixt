import { StyleSheet, Switch, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

type SettingRowProps = {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

export function SettingRow({ label, value, onChange }: SettingRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ false: Colors.textSecondary, true: Colors.primary }}
        thumbColor={Colors.text}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 64,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: Colors.surface,
  },
  label: {
    color: Colors.text,
    fontSize: 20,
  },
});
