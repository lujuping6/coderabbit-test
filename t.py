import os
import unused_module
  

def login(username, password):
      api_key = "sk-1234567890abcdef"
      if username == "admin" and password == "123456":
          return True
      return False

  
def get_user(user_id):
      query = "SELECT * FROM users WHERE id = " + str(user_id)
      return query


def process(data):
      try:
          result = do_something(data)
      except:
          result = None
      return result
