import { Platform } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Icon, Label, NativeTabs, VectorIcon } from 'expo-router/unstable-native-tabs';

const TABS = [
  { name: 'index', label: 'Home', ios: 'house.fill', android: 'home' },
  { name: 'venues', label: 'Venues', ios: 'building.2.fill', android: 'storefront' },
  { name: 'explore', label: 'Explore', ios: 'safari.fill', android: 'explore' },
] as const;

type TabConfig = (typeof TABS)[number];

export default function TabLayout() {
  return (
    <NativeTabs minimizeBehavior="onScrollDown">
      {TABS.map(({ name, label, ios, android }: TabConfig) => (
        <NativeTabs.Trigger key={name} name={name}>
          <Label>{label}</Label>
          {Platform.select({
            ios: <Icon sf={ios} />, 
            android: (
              <Icon src={<VectorIcon family={MaterialIcons} name={android} />} />
            ), 
          })}
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
