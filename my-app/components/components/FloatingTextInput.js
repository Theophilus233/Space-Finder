
import { View, Text, Animated, StyleSheet, TextInput, Pressable } from "react-native";
import { useCallback, useRef, useState } from "react";
import Icon from "../ui/LucideIcon";
import { COLORS } from "../../constant/colors";

export  const  FloatingInput = ({
  value,
  onChangeText,
  type = 'text',
  placeholder,
  icon,
  error,
}) => {
  const translateY = useRef(new Animated.Value(value ? -22 : 0)).current;
  const fontScale = useRef(new Animated.Value(value ? 0.8 : 1)).current;
  const borderColor = useRef(new Animated.Value(0)).current;

  const [isFocused, setIsFocused] = useState(false);
  const [secureVisible, setSecureVisible] = useState(false);
  const isPassword = type === 'password';

  const hasValue = useCallback(() => !!value && value.length > 0, [value]);

  const slideUp = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -28,
        duration: 160,
        useNativeDriver: true,
      }),
      Animated.timing(fontScale, {
        toValue: 0.8,
        duration: 160,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const slideDown = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 160,
        useNativeDriver: true,
      }),
      Animated.timing(fontScale, {
        toValue: 1,
        duration: 160,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleFocus = () => {
    setIsFocused(true);
    slideUp();
    Animated.timing(borderColor, {
      toValue: 1,
      duration: 160,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(borderColor, {
      toValue: 0,
      duration: 160,
      useNativeDriver: false,
    }).start();
    if (!hasValue()) {
      slideDown();
    }
  };

  const clearInput = useCallback(() => {
    onChangeText('');
  }, [onChangeText]);

  const animatedBorderColor = borderColor.interpolate({
    inputRange: [0, 1],
    outputRange: [error ? COLORS.danger : COLORS.border, error ? COLORS.danger : COLORS.borderFocus],
  });

return (
    <View style={styles.inputWrapper}>
      <Animated.View
        style={[
          styles.inputContainer,
          {
            borderColor: error ? COLORS.danger : (isFocused ? COLORS.borderFocus : COLORS.border),
          },
        ]}
      >
        <View style={styles.fieldArea}>
          <Animated.Text
            style={[
              styles.placeholderLabel,
              {
                transform: [
                  { translateY },
                  { scale: fontScale },
                ],
                color: isFocused ? COLORS.borderFocus : COLORS.placeholder,
              },
            ]}
          >
            {placeholder}
          </Animated.Text>

          <TextInput
            value={value}
            onChangeText={onChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            secureTextEntry={isPassword && secureVisible}
            autoCapitalize={type === 'email' ? 'none' : 'words'}
            keyboardType={type === 'email' ? 'email-address' : 'default'}
            style={styles.textInput}
            selectionColor={COLORS.primary}
          />
        </View>

        {icon ? (
          <Icon name={icon} size={18} color={isFocused ? COLORS.borderFocus : COLORS.subtext} style={styles.trailingIcon} />
        ) : null}

        {isPassword ? (
          <Pressable onPress={() => setSecureVisible(!secureVisible)} hitSlop={10}>
            <Icon name={secureVisible ? 'eye-off' : 'eye'} size={18} color={COLORS.subtext} />
          </Pressable>
        ) : hasValue() ? (
          <Pressable onPress={clearInput} hitSlop={10}>
            <Icon name="x" size={18} color={COLORS.subtext} />
          </Pressable>
        ) : null}
      </Animated.View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};



const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.subtext,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
  },
  inputWrapper: {
    marginBottom: 18,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 56,
   
  },
trailingIcon: {
    marginLeft: 10,
},
  fieldArea: {
    flex: 1,
    justifyContent: 'center',
    height: '100%',
  },
  placeholderLabel: {
    position: 'absolute',
    left: 0,
    fontSize: 15,
    backgroundColor:'#FFF',
    paddingHorizontal:5,
  },
  textInput: {
    fontSize: 15,
    color: COLORS.text,
    paddingTop: 14,
    height: '100%',
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
  submitError: {
    color: COLORS.danger,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },
  signupButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  signupButtonPressed: {
    backgroundColor: COLORS.primaryPressed,
  },
  signupButtonDisabled: {
    opacity: 0.7,
  },
  signupButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: COLORS.subtext,
    fontSize: 14,
  },
  signinLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});