package com.fastfood.fastfood_backend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.context.MessageSource;
import org.springframework.stereotype.Service;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageSource messageSource;

    public String getMessage(String key, String lang) {
        Locale locale = lang != null
            ? Locale.forLanguageTag(lang)
            : Locale.forLanguageTag("es");
        return messageSource.getMessage(key, null, key, locale);
    }
}