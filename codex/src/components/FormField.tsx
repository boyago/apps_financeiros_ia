import { ComponentProps } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

type Props = TextInputProps & {
  label: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
  error?: string;
};

export function FormField({ label, icon, error, multiline, style, ...props }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, multiline && styles.multiline, error && styles.errorBorder]}>
        {icon ? <Ionicons name={icon} size={20} color={colors.muted} /> : null}
        <TextInput
          {...props}
          multiline={multiline}
          placeholderTextColor={colors.muted}
          style={[styles.input, multiline && styles.multilineInput, style]}
        />
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 7,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  inputContainer: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    paddingVertical: spacing.md,
  },
  multiline: {
    minHeight: 96,
    alignItems: 'flex-start',
  },
  multilineInput: {
    minHeight: 92,
    textAlignVertical: 'top',
  },
  errorBorder: {
    borderColor: colors.expense,
  },
  errorText: {
    color: colors.expense,
    fontSize: 12,
  },
});
